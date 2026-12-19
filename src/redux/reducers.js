import { combineReducers } from "redux";
import charactersReducer from "./charactersSlice";
import userReducer from "./userSlice";

const rootReducer = combineReducers({
    user: userReducer,
    characters: charactersReducer,
});

export default rootReducer;
