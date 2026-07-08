import { configureStore } from "@reduxjs/toolkit";
import slotBookingSlice from "../features/slotBookingSlice"

 export const store =configureStore({
    reducer:{
        booking :slotBookingSlice
    }
})
// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch