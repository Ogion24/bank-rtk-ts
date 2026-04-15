import {configureStore} from '@reduxjs/toolkit';
import quote from '../features/quote/quoteSlice.ts';
import balance from '../features/balance/balanceSlice.ts'



export const store = configureStore({
    reducer: {
        quote, balance

    }
});// (dispatch функция - принимает экшен и заменяет State)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;//  возвращает тип этого диспатча