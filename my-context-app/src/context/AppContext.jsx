import {createContext} from 'react';

export const AppContext = createContext('немає даних')

export function AppProvider({children}){
    const users = ['Іван','Марія','Олег'];

    return(
        <AppContext.Provider value={users}>
             {children}
        </AppContext.Provider>
    );
}