const badgeEmployee = new WeakMap();

class Employee {
    constructor(name){
        this.name = name;
    }
    viewName(){
        console.log(this.name);
    }
    isValidEmployee(badgeEmployee){

        return new Promise((resolve, reject)=> {
            console.log("Controllo del dipendente ", this.name);
            const currentEmployeeMap = badgeEmployee.get(this);
             setTimeout(()=>{
                if(currentEmployeeMap){
                    resolve("Dipendente Valido, può entrare")
                }
                reject("Dipendente non Valido, non può entrare")

             }, 1000);

                })
        
        }
}

class Badge {
    #badge
    constructor(badge){
        this.#badge = Symbol(`${badge}`)
    }
    viewBadge(){
        console.log(this.#badge);
    }
}


const giovanni = new Employee("Giovanni")
const simone = new Employee("Simone");
badgeEmployee.set(simone, new Badge(89732475));

simone.viewName();
console.log(badgeEmployee.get(simone));
// giovanni.isValidEmployee(badgeEmployee).then(msg => console.log(msg)).catch(err => console.error(err));
const checkEmployee = async(employee)=>{
    try {
        const msg = await employee.isValidEmployee(badgeEmployee);
        console.log(msg);
    } catch (error) {
        console.error(error);
    }
}

checkEmployee(giovanni);

// Ora che hai confermato che il collegamento Dipendente <-> Badge funziona nella WeakMap, 
// devi pensare alla funzione di timbratura.

// Ricorda la sfida:

// Deve essere una funzione (o un metodo) che riceve un Employee.

// Deve andare a controllare nella WeakMap se a quell'impiegato corrisponde un badge.

// Deve farlo in modo asincrono (come se un lettore hardware ci mettesse un secondo a rispondere).

// Come imposteresti il controllo nella WeakMap all'interno di una Promise? Prova a 
// pensarci, io sono qui per darti un feedback sul ragionamento!

// Vorresti che approfondissimo come gestire il "fallimento" della timbratura (se 
//     l'utente non ha il badge) o proseguiamo con la scrittura della funzione?