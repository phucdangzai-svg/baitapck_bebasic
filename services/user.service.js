import * as userRepo from "../repositories/user.repository.js";
import { createError } from "../utils/createError.js";

const ALL_ROLE = ["USER", "ADMIN"];

const checkId = (id) => {
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) {
    throw createError(400, "Id người dùng không hợp lệ");
  }
  return userId;
};

const checkProfile = (fullName, phone) => {
  const errors = [];
  if (typeof fullName !== "string" || fullName.trim() === "") {
    errors.push("Họ tên không được để trống");
  }
  if (typeof phone !== "string" || !/^\d{10}$/.test(phone)) {
    errors.push("Số điện thoại phải gồm 10 chữ số");
  }
  return errors;
};

export const updateUserProfile = async (userId, data) => {
  const existing = await userRepo.findById(userId);
  if (!existing) {
    throw createError(404, "Không tìm thấy người dùng");
  }

  if (data.fullName === undefined && data.phone === undefined) {
    throw createError(400, "Cần gửi họ tên hoặc số điện thoại để cập nhật");
  }

  let fullName = existing.full_name;
  let phone = existing.phone;
  if (data.fullName !== undefined) fullName = data.fullName;
  if (data.phone !== undefined) phone = data.phone;

  const errors = checkProfile(fullName, phone);
  if (errors.length > 0) {
    throw createError(400, "Dữ liệu không hợp lệ", errors);
  }

  await userRepo.updateUser(userId, { fullName: fullName.trim(), phone });

  return await userRepo.findById(userId);
};

export const getAllUser = async () => {
  return await userRepo.getAllUser();
};

export const getUserById = async (id) => {
  const user = await userRepo.findById(checkId(id));
  if (!user) {
    throw createError(404, "Không tìm thấy người dùng");
  }

  return user;
};
export const getUserProfile = async (userId) => {
  const user = await userRepo.findById(userId);
  if (!user) {
    throw createError(404, "Không tìm thấy người dùng");
  }

  return user;
};

export const updateUserById = async (id, data, currentUser) => {
  const userId = checkId(id);

  const existing = await userRepo.findById(userId);
  if (!existing) {
    throw createError(404, "Không tìm thấy người dùng");
  }

  if (
    data.fullName === undefined &&
    data.phone === undefined &&
    data.role === undefined
  ) {
    throw createError(
      400,
      "Cần gửi họ tên, số điện thoại hoặc vai trò để cập nhật",
    );
  }

  let fullName = existing.full_name;
  let phone = existing.phone;
  let role = existing.role;
  if (data.fullName !== undefined) fullName = data.fullName;
  if (data.phone !== undefined) phone = data.phone;
  if (data.role !== undefined) role = data.role;

  const errors = checkProfile(fullName, phone);
  if (!ALL_ROLE.includes(role)) {
    errors.push("Vai trò phải là USER hoặc ADMIN");
  }
  if (errors.length > 0) {
    throw createError(400, "Dữ liệu không hợp lệ", errors);
  }

  if (userId === currentUser.id && role !== existing.role) {
    throw createError(400, "Bạn không thể tự đổi vai trò của chính mình");
  }

  await userRepo.updateUserByAdmin(userId, {
    fullName: fullName.trim(),
    phone,
    role,
  });

  return await userRepo.findById(userId);
};
