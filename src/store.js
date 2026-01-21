export const initialStore=()=>{
  return{
    message: null,
    personajes: [],
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'set_personajes': // <--- Caso nuevo para guardar la lista
      return {
        ...store,
        personajes: action.payload
      };
    
    default:
      return store; // Cambia throw Error por return store para que no se rompa
  }    
}
