// let a:number=23
// console.log(typeof(a))

// inference

// let b=34 //inference

//annotation

// let a:string="start"


// let products={
//     name:"simple products",
//     description:"this is a simple product",
//     price:5600
// }

// products.name.toLowerCase()
// products.price.toString()

// console.log(products.price.toString())

// array

// let name=["alice","bob","chalie"]
// console.log(name)
// console.log(typeof(name))

// let items:Array<string| number| boolean>=["sachin",34,true]

// console.log(items)
// console.log(typeof(items))


//tuple

// let location:[number,number]=[4567,2345]
// location.push(100)
// location.push("hello")


// let user:[number,string]=[7384,'hello']


//object type


// let user:{
//     name:string,
//     email:string,
//     age:number
// }

// user={
//     name:"Alice",
//     email:"alice@gmail.com",
//     age:
// }

// console.log(user)

// let user:{
//     name:string,
//     email:string,
//     age?:number
// }


// user={
//     name:"Alice",
//     email:"alice@gmail.com",
   
// }

// console.log(user)


//typee alies

//functions

// type Sum=(a:number,b:number)=>number

// const sum:Sum=(a,b)=>{return a+b}
// console.log(sum(4,5))

// const sum=(a:number,b:number):number=>{return a+b}
// console.log(sum(5,6))

// function sum(a:number,b:number):number{
//     return a+b
// }

// console.log(sum(4,5))


// type User={
//     id:string,
//     name:string,
//     email:string
// }

// function greed(user:User){
//     return `Hello ${user.name}`
// }

// console.log(greed({id:"1",name:"rahul",email:"rahul@gmail.com"}))


// function greet(user:User):void{
//     console.log(`Hello ${user.name}`)
// }
// greet({id:"1",name:"rahul",email:"rahul@gmail.com"})


//function optional parameter
// function user(name:string,age?:number):string{
//     return  `Hello your name is ${name} and your age is ${age}`
// }


// console.log(user("rahul",49))


// function default parameter

// function greet(name:string,age:number=20):string{
//     return `hello ${name} your age is ${age}`
// }

// console.log(greet("arun",60))



// functions rest parameter

// function number(...num:number[]){
//     return num
// }

// console.log(number(1,2,3,4,5))

//program sum all numbers

// function sumAll(...num:number[]){
//     return num.reduce((acc,curr)=>acc+curr,0)
// }

// console.log(sumAll(1,2,3,4))

// union type

// type Password=string|number
// let password:Password="hello"//string
// console.log(password)
// password=1234 //number
// console.log(password)


// uniun and literals

// type httpMethod="GET" | "POST" | "DELETE" | "PATCH" | "PUT" |23

// let method:httpMethod
  //work on fixed values
// method="GET"
// method="POST"
// method="DELETE"
// method="PATCH"
// method="PUT"
// method=23
// type User={
//   readonly _id:string,
//   name:string,
//   email:string,
//   age:number
// }

// type fetchData=

// {status:200,user:User}|
// {status:401,user:User}

// function getUserData():fetchData{
//      return{
//       status:200,
//       user:{
//         _id:"123",
//         name:"rahul",
//         email:"rahul@gmail.com",
//         age:40
//       }
//      }
// }

// console.log(getUserData())



// type User={
//   readonly _id:string,
//   name:string,
//   email:string,
//   age:number
// }


// function greet(user?:User){
//   return `Hello name is ${user?.name}`
// }
// console.log(greet())


//nullish collasion 

// type User = {
//   readonly _id: string,
//   name: string,
//   email: string,
//   age: number
// }

// function greet(user?: User) {
//   console.log(`hello ${user?.name ?? "arun"}`)
// }

// greet({
//   _id: "123",
//   name: "manish",
//   email: "manish@gmail.com",
//   age: 59
// })



// interface   User{
//   readonly _id:string,
//   name:string,
//   email:string,
//   hassPassword:string

// }


// interface Admin extends User{
//   role:"admin",
//   permission:string[]

// }

// let user:Admin

//generics


// function getFirstELement<T>(arr:T[]):T|undefined{
//   return arr[0]

// }


// let first=getFirstELement(["a","b","c","d",1])

// if(typeof first=="string"){
//   first?.toUpperCase()
// }



// utility


// interface User{
//   readonly _id:string,
//   name:string,
//   email:string,
//   hashPassword:string,
//   dob:Date,
//   createdAt:Date,
//   updateAt:Date
// }

// type UserRequestBod=Pick<User ,"name"|"dob"> //pick krke
// type UserRespence=Omit<User, "name"|"dob"> //chhod ke 
// type updateUser=Partial<User>
// type ReadOnlyUser=Readonly<User>
// type RequiredUser=Required<User>

// type UserName=string|number|null|undefineddd
// type definitedUser=NonNullable<UserName>


// interface User{
//   name:string,
//   email:string,
//   getData():string|undefined
// }

// class getUserData implements User{
//   name: string;
//   email: string;
//   getData(): string | undefined {
//       return this.name
//   }


//   constructor(email:string,name:string){
//     this.name=name
//     this.email=email
//   }
// }


// const user=new getUserData("arun","arun@gmail.com")