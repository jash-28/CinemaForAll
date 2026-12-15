import api from "./api.js";
export const createGroup = async (groupData) => (await api.post("/groups", groupData)).data;
export const getMyGroups = async () => (await api.get("/groups/my-groups")).data;
export const joinGroup = async (inviteCode) => (await api.post("/groups/join", { inviteCode })).data;
export const getGroupById = async (groupId) => (await api.get(`/groups/${encodeURIComponent(groupId)}`)).data;
