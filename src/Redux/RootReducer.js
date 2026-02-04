import { combineReducers } from "@reduxjs/toolkit"; 
import cardslice from "./Slice/user.slice"


const Rootreducer = combineReducers({
    user:cardslice
})
export default Rootreducer