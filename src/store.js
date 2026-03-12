import { createStore, applyMiddleware } from "redux";
import loggerMiddleware from "./loggerMiddleware";

let initialState = {
    income: 0,
    expense: 0 
}

const financialReducer = (state = initialState, action) => {
    switch (action.type) {
        case "ADD_INCOME":
            return {
                ...state,
                income: state.income + action.payload
            }
        case "ADD_EXPENSE":
            return {
                ...state,
                expense: state.expense + action.payload 
            }
        default:
            return state
    }        
}

const store = createStore(financialReducer, applyMiddleware(loggerMiddleware));

export default store;