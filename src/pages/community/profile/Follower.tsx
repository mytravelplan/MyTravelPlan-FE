import UserList from "./UserList";

const FOLLOWERS = [
  { id: "1", name: "최유나", username: "travel_snap", following: false },
  { id: "2", name: "정민호", username: "photo_diary", following: true },
  { id: "3", name: "한소희", username: "art_lover", following: false },
  { id: "4", name: "오세훈", username: "city_walker", following: true },
];

const Follower = () => <UserList users={FOLLOWERS} />;

export default Follower;
