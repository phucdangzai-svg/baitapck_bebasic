import * as userService from "../services/user.service.js";
import { sendSuccess } from "../utils/response.js";

export const getUserProfile = async (req, res, next) => {
  try {
    const user = await userService.getUserProfile(req.user.id);
    sendSuccess(res, user, "Lấy thông tin cá nhân thành công");
  } catch (error) {
    next(error);
  }
};

export const updateUserProfile = async (req, res, next) => {
  try {
    const user = await userService.updateUserProfile(req.user.id, req.body);
    sendSuccess(res, user, "Cập nhật thông tin thành công");
  } catch (error) {
    next(error);
  }
};
export const getAllUser = async (req, res, next) => {
  try {
    const users = await userService.getAllUser();
    sendSuccess(res, users, "Lấy danh sách người dùng thành công");
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    sendSuccess(res, user, "Lấy thông tin người dùng thành công");
  } catch (error) {
    next(error);
  }
};

export const updateUserById = async (req, res, next) => {
  try {
    const user = await userService.updateUserById(
      req.params.id,
      req.body,
      req.user,
    );
    sendSuccess(res, user, "Cập nhật người dùng thành công");
  } catch (error) {
    next(error);
  }
};
