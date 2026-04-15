import {putQuote} from "../quote/quoteSlice.ts";
import type {AppDispatch} from "../../app/store.ts";

export  const fetchQuote = () =>  {// action creator в котором можно задиспатчить функцию
    return (dispatch : AppDispatch) => {// callback для dispatch ---> Operation-->>36
        dispatch(putQuote('Pending...'))
        fetch('https://api.gameofthronesquotes.xyz/v1/random')
            .then(response => response.json())
            .then(data => dispatch(putQuote(data.sentence)))
            .catch(error => {console.log(error);
                dispatch(putQuote('Failed to fetch quote. Please try again'));
            })
    }
}