import {createContext} from 'react'

export let myStore = createContext();

export let ContextProvider = ({ children }) => {
    let greet = "Good Morning";
    return <myStore.Provider value={greet}>
        {children}
    </myStore.Provider>;
}