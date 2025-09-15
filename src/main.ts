// Tipi per le strutture dati
interface Recipe {
  id: number;
  title: string;
  chefId: number; 
}

interface User {
  id: number;
  firstName: string;
  lastName: string;
  birthDate: string;
 
}


async function getChefBirthday(id: number): Promise<string> {
  try {

    const response: Response = await fetch(`https://dummyjson.com/recipes/${id}`);
    if (!response.ok) throw new Error("Recipe non trovata");
    
    const recipe: Recipe = await response.json();


    const userResponse: Response = await fetch(`https://dummyjson.com/users/${recipe.chefId}`);
    if (!userResponse.ok) throw new Error("User non trovato");

    const user: User = await userResponse.json();

    return user.birthDate;
  } catch (error: any) {
    throw new Error(error.message || "Errore generico");
  }
}


getChefBirthday(1)
  .then((birthday: string) => console.log("Data di nascita dello chef:", birthday))
  .catch((error: Error) => console.error("Errore:", error.message));
