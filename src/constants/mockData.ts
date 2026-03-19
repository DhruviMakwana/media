import { IInviteUser, IUser } from "@/types/user-management.types";
import { USER_ROLE_TYPES } from "./users";

export const USERS_DATA: IUser[] = [
  {
    id: "1",
    name: "Max Planck",
    email: "max.planck@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Max+Planck&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: true,
  },
  {
    id: "2",
    name: "Michael Faraday",
    email: "michael.faraday@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Michael+Faraday&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: false,
  },
  {
    id: "3",
    name: "Robert Oppenheimer",
    email: "robert.oppenheimer@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Robert+Oppenheimer&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "4",
    name: "Marie Curie",
    email: "marie.curie@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Marie+Curie&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: true,
  },
  {
    id: "5",
    name: "Nikola Tesla",
    email: "nikola.tesla@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Nikola+Tesla&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "6",
    name: "Albert Einstein",
    email: "albert.einstein@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Albert+Einstein&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: false,
  },
  {
    id: "7",
    name: "Galileo Galilei",
    email: "galileo.galilei@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Galileo+Galilei&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "8",
    name: "Isaac Newton",
    email: "isaac.newton@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Isaac+Newton&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: true,
  },
  {
    id: "9",
    name: "Ada Lovelace",
    email: "ada.lovelace@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Ada+Lovelace&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "10",
    name: "Stephen Hawking",
    email: "stephen.hawking@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Stephen+Hawking&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: false,
  },
  {
    id: "11",
    name: "Dmitri Mendeleev",
    email: "dmitri.mendeleev@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Dmitri+Mendeleev&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "12",
    name: "Rosalind Franklin",
    email: "rosalind.franklin@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Rosalind+Franklin&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: false,
  },
  {
    id: "13",
    name: "Richard Feynman",
    email: "richard.feynman@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Richard+Feynman&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: true,
  },
  {
    id: "14",
    name: "Erwin Schrödinger",
    email: "erwin.schrodinger@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Erwin+Schrodinger&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: false,
  },
  {
    id: "15",
    name: "James Clerk Maxwell",
    email: "james.maxwell@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=James+Maxwell&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: true,
  },
  {
    id: "16",
    name: "Charles Darwin",
    email: "charles.darwin@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Charles+Darwin&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "17",
    name: "Johannes Kepler",
    email: "johannes.kepler@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Johannes+Kepler&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: false,
  },
  {
    id: "18",
    name: "Carl Sagan",
    email: "carl.sagan@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Carl+Sagan&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "19",
    name: "Niels Bohr",
    email: "niels.bohr@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Niels+Bohr&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: true,
  },
  {
    id: "20",
    name: "Barbara McClintock",
    email: "barbara.mcclintock@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Barbara+McClintock&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: false,
  },
  {
    id: "21",
    name: "Enrico Fermi",
    email: "enrico.fermi@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Enrico+Fermi&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: true,
  },
  {
    id: "22",
    name: "Jane Goodall",
    email: "jane.goodall@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Jane+Goodall&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "23",
    name: "Louis Pasteur",
    email: "louis.pasteur@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Louis+Pasteur&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: false,
  },
  {
    id: "24",
    name: "Emmy Noether",
    email: "emmy.noether@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Emmy+Noether&background=random",
    role: USER_ROLE_TYPES.COLLABORATOR,
    isActive: true,
  },
  {
    id: "25",
    name: "Grace Hopper",
    email: "grace.hopper@science.com",
    profileImage:
      "https://ui-avatars.com/api/?name=Grace+Hopper&background=random",
    role: USER_ROLE_TYPES.ADMIN,
    isActive: true,
  },
];
