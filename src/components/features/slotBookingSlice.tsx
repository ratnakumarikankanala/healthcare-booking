import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedDoctor: null,
    selectedDate: null,
    selectedSlot: null,
    booking: null
}
const SlotBookingSlice = createSlice({
    name: "slotBooking",
    initialState,
    reducers: {
        selectDoctor: (state = initialState, action) => {
            state.selectedDoctor=action.payload.value;

        }
    }
})
export const { selectDoctor } = SlotBookingSlice.actions
export default SlotBookingSlice.reducer