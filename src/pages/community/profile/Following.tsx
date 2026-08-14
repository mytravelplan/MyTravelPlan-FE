import UserList from "./UserList";

const FOLLOWING = [
  { id: "1", name: "김경현", username: "PabloPicasso_5071780", following: true },
  { id: "2", name: "이수진", username: "VanGogh_Star", following: true },
  { id: "3", name: "박지훈", username: "Monet_Garden", following: false },
];

const Following = () => <UserList users={FOLLOWING} />;

export default Following;
