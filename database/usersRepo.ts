export class UserRepository {
  findById(id: number) {
    return allUser.find((a) => a.id == id);
  }

  findAll() {
    return allUser;
  }

  save(user: {
    id: number;
    name: string;
    following: Array<number>;
    folowers: Array<number>;
  }) {
    allUser.push(user);
  }

  selected() {
    return this.findById(selectedUserId);
  }
}

export const GhostUser = {
  id: -1,
  name: "Unknown",
  following: [],
  folowers: [],
  imagePath: require("@/assets/images/pdp.png"),
  city: "Unkown",
  phoneNumber: "unkown",
  bio: "unkown",
  status: false,
};

let selectedUserId = 1;

const allUser = [
  {
    id: 1,
    name: "Josie harilanto",
    following: [3],
    folowers: [5, 3],
  },
  {
    id: 2,
    name: "Tatiana harilanto",
    following: [],
    folowers: [],
  },
  {
    id: 3,
    name: "Rabary Mananjara",
    following: [1],
    folowers: [1],
  },
  {
    id: 4,
    name: "Miarantsoa Bomanga",
    following: [],
    folowers: [],
  },
  {
    id: 5,
    name: "Ainsi de suite",
    following: [1],
    folowers: [],
  },
];
