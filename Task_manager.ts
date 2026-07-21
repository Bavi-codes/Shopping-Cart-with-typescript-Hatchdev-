//Task interface
interface Task{
    id : number
    title: string
    priority: number
}

class TaskManager{
    private tasks: Task[] = [];
    //tasks is an array of Task and it inherits its attributes

//Add Tasks method
public addTask(id:number, title:string, priority:number): void{
    //1. Define a new task(task to be added)
    const newTask: Task = {id, title, priority};
    //2. Action that adds the new task
    this.tasks.push(newTask)
    console.log(`Added: ${title}`)
}
//linear search.
//Using Big O(n)
public BadSearchByID(targetID: number): Task | null{
    for (let i = 0; this.tasks.length; i++){ 
        if (this.tasks[i].id === targetID){
            return this.tasks[i];
        } //we found the task we are searching for
    }
    return null //We couldn't find the task we are searching for
}

//Using Big O(log n)
public GoodSearchByID(targetID:number) : Task | null{
    this.tasks.sort((a,b) => a.id - b.id);

    let left = 0
    let right = this.tasks.length - 1

    while(left <= right){
        let mid = Math.floor((left + right)/2) //getting the average
        let currentTask = this.tasks[mid]

        if (currentTask.id === targetID){
            return currentTask; //we found the Task we are searching for

        }else if (currentTask.id < targetID){
            left = mid + 1 //Throwing away the left side
        }else {
            right = mid - 1 //Throwing the right side
        }
    }
    return null;
}

//Sort By Priority Method  - Using Big O(n log n)
public slowSortByPriority(): void{
    this.tasks.sort((a,b) => b.priority - a.priority)
}

//print the current task into the console
public printTasks():void{
    console.log("\n ---current Task List---")
    this.tasks.forEach(t=> console.log(`[ID:${t.id}] ${t.title} - Priority: ${t.priority}`))
    console.log("----------\n")
}

}



//Initialize the Task Manager
const manager = new TaskManager();

manager.addTask(1, "Watch world cup", 3)
manager.addTask(10, "Watch Neflix", 2)
manager.addTask(467, "Read Ke", 1)
manager.addTask(122, "Go for HatchDev", 3)
manager.addTask(102, "Play Chess", 2)
manager.addTask(419, "Wash the Dishes", 2)
manager.addTask(67, "Buy smoov", 1)
manager.addTask(69, "Rob a Bank with Vivian", 3)
manager.addTask(300, "Visit grandmother", 3)

manager.printTasks()

console.log("Searching for ID 419")
const foundTask = manager.GoodSearchByID(419)
console.log("Result found:", foundTask)

//SORTING
console.log("\nSorting tasks by highest priority")
manager.slowSortByPriority()
manager.printTasks()


//PROJECT
//E- commerce shopping cart - shopify 
//sort by price, add to cart, 