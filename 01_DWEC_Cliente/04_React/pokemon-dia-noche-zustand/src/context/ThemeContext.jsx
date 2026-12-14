import { createContext, useContext, useEffect, useRef, useState } from "react";

const ThemeContext = createContext();

// Creamos el proveedor de esa información y el children quiere decir que todos los componentes que esten englobados dentro de este provider tienen
// acceso a las dos cosas que proporciona, el theme y el toggleTheme

export function ThemeProvider({children}){

    const [ theme, setTheme ] = useState('day');
    const audioRef = useRef(null);

    // Creamos una única instancia del audio al montar el Provider
    useEffect(() => {
        const audio = new Audio(nightSound);
        audio.volume = 0.4;
        audio.current = audio;

        return () => {
            audio.pause();
            audio.src= "";
        }
    })

    // Función para cambiar el tema de claro a oscuro, envolvemos la función porque como necesita parametros (receivedTheme) cuando la lancemos desde
    // un onClick={toggleTheme('day')} 

    const toggleTheme = () => {
        const nextTheme = theme === 'day' ? 'night' : 'day';

        setTheme(nextTheme)

        const audio = audioRef.current;

        if(nextTheme === 'night'){
            audio.play();
        } else {
            audio.pause();
        }

        setTheme(receivedTheme => ( receivedTheme === 'day' ? 'night' : 'day'))
    }

    // Retornamos el provider y le pasamos la variable theme y la funcion toggleTheme para que las utilicen los componentes que usen este Provider
    return (
        <ThemeContext.Provider valor={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )

}

// Creamos el hook personalizado para englobar todo y poder acceder a esto sin importar el useContext aparte del provider en todos los 
// componentes donde queramos usarlo.

export function useTheme(){
    return useContext(ThemeContext);
}
