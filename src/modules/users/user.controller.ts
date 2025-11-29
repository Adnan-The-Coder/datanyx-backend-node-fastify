import * as UserService from "./user.service";

export const getUsersHandler = async () => {
  return UserService.getUsers();
};

export const createUserHandler = async (req: any) => {
  return UserService.createUser(req.body);
};
