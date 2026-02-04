import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import cardapi from "../Api/user";


export  const  fatchcard = createAsyncThunk(
    "jhb",
    async(_,{rejectWithValue})=>{
try {
     return await cardapi();
} catch (error) {
    return rejectWithValue.error(error)
}
    }
)


const cardslice = createSlice({
    name:"card",
    initialState:{
        list:[],
        loading:false,
        error:null
    },
    extraReducers:(builder)=>{
        builder
        .addCase(cardapi.panding,(state)=>{
            state.loading = true
            
        })
        .addCase(cardapi.fulfilled,(state,action)=>{
            state.list = action.payload
            state.loading = true

        })
        .addCase(cardapi.rejected,(state,action)=>{
            state.loading = true
            state.error = action.payload;
        })
    }
})
export default cardslice.reducer