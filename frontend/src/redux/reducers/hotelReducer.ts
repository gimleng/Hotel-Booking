interface HotelState {
  currentuser: null | {
    _id: string;
    name: string;
    email: string;
    tel: string;
    role: string;
    createdAt: string;
    __v: number;
  };
}

const initialState: HotelState = {
  currentuser: null,
};

export const hotelReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case "SET_CURRENT_USER":
      return {
        ...state,
        currentuser: action.payload,
      };

    default:
      return state;
  }
};
