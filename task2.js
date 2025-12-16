const redux = require("redux");
const createStore = redux.createStore;
const combineReducers=redux.combineReducers;

const cakeinitialState = {
    noOfCakes: 10
    
}
const iceCreaminitialState = {
   noOfIceCreams: 20
    
}

const buyCake = () => {
    return {
        type: "BUY_CAKE"
    }

}
const buyIceCreams = () => {
    return {
        type: "BUY_ICECREAM"
    }
}

const cakereducer = (state = cakeinitialState, action) => {
    switch (action.type) {
        case "BUY_CAKE":
            return {
                ...state, noOfCakes: state.noOfCakes - 1
            }
        

        default:
            return state

    }
}
const iceCreamreducer = (state = iceCreaminitialState, action) => {
    switch (action.type) {
      
        case "BUY_ICECREAM":
            return {
                ...state, noOfIceCreams: state.noOfIceCreams - 1
            }

        default:
            return state

    }
}
const rootreducer = combineReducers(
    {
        cake:cakereducer,
        iceCream:iceCreamreducer
    }
)

const store = createStore(rootreducer);
console.log("initial state", store.getState());
const unsubscribe = store.subscribe(() => console.log("updated state", store.getState()))
store.dispatch(buyCake())
store.dispatch(buyCake())
store.dispatch(buyIceCreams())
store.dispatch(buyIceCreams())
unsubscribe()