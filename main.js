const fs = require('node:fs')
const path = require('node:path')
const FilePath = path.resolve('./test.txt')
const dest_File_Path = path.resolve('./dest.txt')

// ----------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------
// Part1: Core Modules ( 1.5 Grades)
// 1. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
// • Input Example: "./big.txt"
// • Output Example: log each chunk

// ------------ solution
// const readStream = fs.createReadStream(FilePath , {highWaterMark: 20})


// readStream.on('data' , (chunk)=>{
//     console.log(chunk.toString());
    
// })

// ----------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------

// 2. Use readable and writable streams to copy content from one file to another. (0.5 Grade)
// • Input Example: "./source.txt", "./dest.txt"
// • Output Example: File copied using streams

// -------------------- solution

// const readStream = fs.createReadStream(FilePath)
// const writeStream = fs.createWriteStream(dest_File_Path)

// readStream.on('data' , (chunk)=>{
//     writeStream.write(chunk)
//     console.log(chunk);
    
// })

//&&

// readStream.pipe(writeStream)

// ----------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------

// 3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
// • Input Example: "./data.txt", "./data.txt.gz"

//-------------solution
// const {createGzip} = require('node:zlib')
// const Zip = createGzip()
// const destGZfilePath = path.resolve('./dest.txt.gz')
// // -----------------------------------------------
// const readStream = fs.createReadStream(FilePath)
// const writeStream = fs.createWriteStream(destGZfilePath)


// readStream.pipe(Zip).pipe(writeStream)

// ----------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------

//stream done --
//http module next --


const http = require('node:http')
const port = 3000

// ----------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------
// 
// Part2: Simple CRUD Operations Using HTTP ( 5.5 Grades):
// For allthe following APIs, you must use the fs module to read and write data from a JSON file (e.g., users.json).
// Do not store or manage data using arrays (0.5 Grades).




// --------------- solution 




const UsersTable_JSON = path.resolve('./User_Table.json')

const jsonfile = fs.readFileSync(UsersTable_JSON, {encoding : "utf-8"})
let userdata = jsonfile ? JSON.parse(jsonfile) : []

const server = http.createServer( (req , res)=>{
const writeStream = fs.createWriteStream(UsersTable_JSON )
    // --------------------------------------------------------------
    // 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before) (1 Grade)
    // o URL: POST /user
    if (req.method === 'POST' && req.url === '/user') {
        // collecting the chunks into NewUserData -- 1
        let NewUserData = '';
        req.on('data' , (chunk)=>{
            NewUserData += chunk
        })
        
        req.on('end' , ()=>{
        // converting the NewUserData form json to object -- 2
            const data = JSON.parse(NewUserData) 
        // make sure the array has data -- 3
            if (userdata.length > 0) {
            // ------   ---------------------------------
                // sercheing for existing email -- 3 ( i know we need to do that on the id but i think the user his not ho gona type the id him self )
                const existingUser = userdata.find( (account)=>{
                    if (account.Email == data.Email) {
                        return true
                    }else {
                        return false
                    }
                } )
                // if existingUser return   content = true then its must be another account with the same email - - 4
                if (existingUser) {
                    res.writeHead(409 , {'content-type' : 'application/json'})
                    res.end( JSON.stringify(
                        {
                            message : 'accunt already exist'
                        }
                    ) )
                            
                }else {
                    userdata.push(data)
                    res.writeHead(201 , {'content-type' : 'application/json'})
                    res.end( JSON.stringify(
                        {
                            message : 'Account added successfly'
                        }
                    ) )
                }
            // ---------------------------------------
            } else{
                // if ther no data in userdata then we dont need to sercheing for existingUser -- 5
                userdata.push(data)
                res.writeHead(201 , {'content-type' : 'application/json'})
                    res.end( JSON.stringify(
                        {
                            message : 'Account added successfly'
                        }
                    ))
            }
            // save the changes in the array to json file -- 6
            writeStream.write( JSON.stringify(userdata) )
            
        })
        
    }
    // --------------------------------------------------------------
    // --------------------------------------------------------------
    // --------------------------------------------------------------
    // 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL (1 Grade)
    // Note: Remember to update the corresponding values in the JSON file
    if (req.method === 'PATCH' & req.url.startsWith('/users') ) {
        let data ='';
        req.on('data' , (chunk)=>{
            data += chunk.toString()
        })
        
        req.on('end' , ()=>{

            if (userdata.length > 0) {
                // getting id from url -- 1
                const id = req.url.replace('/users/','')
                const NewUserData = JSON.parse(data)
                // getting that user by id -- 2
                const User = userdata.find( (user , i )=> {
                    if (user.id == id) {
                        // bind the new data into that user object
                        // by this condition the UserName & Email & Age are optional
                        NewUserData.UserName && (userdata[i].UserName = NewUserData.UserName )
                        NewUserData.Email && (userdata[i].Email = NewUserData.Email )
                        NewUserData.Age && (userdata[i].Age = NewUserData.Age )
                        // i didnt do userdata[i] = NewUserData because that will overwrite on id 
                        
                        return  userdata[i] // or return true
                    }
                    return undefined
                } )
                // console.log(id);
                // console.log(userdata[0].id);
                
                // makeing sure ther user with that id -- 4
                if (User) {
                    console.log('info updated : ', User);
                    
                    // writeStream.write( JSON.stringify(userdata) )
                    // -----------------------------------------------------
                    // -----------------------------------------------------
                    // -----------------------------------------------------
                    // --- end the stream with respons -- 5
                    res.writeHead(202 , {'content-type':'application/json'})
                    res.end( JSON.stringify(
                        {
                            message : 'user info updated'
                        }
                    ) )
                    
                }else{
                    // didnt find the user with that id 
                    // writeStream.write( JSON.stringify(userdata) )
                    res.writeHead(404 , {'content-type':'application/json'})
                    res.end( JSON.stringify(
                        {
                            message : 'User Not Found'
                        }
                    ) )
                }
                // at the end will update the info the changed in the json file to save -- 6
                writeStream.write( JSON.stringify(userdata) )
            }else{
                // if json file has no data
                res.end('ther is no data')
            }
        } )
        
    }
    // --------------------------------------------------------------
    // --------------------------------------------------------------
    // --------------------------------------------------------------
    //3. Create an API that deletes a User by ID. The user id should be retrieved from the URL (1 Grade)
    // Note: Remember to delete the user from the file
    if (req.method === 'DELETE' & req.url.startsWith('/users') ) {
        let data ='';
        req.on('data' , (chunk)=>{
            data += chunk.toString()
        })
            
        req.on('end' , ()=>{
            if (userdata.length > 0) {
                // getting id from url -- 1
                const id = req.url.replace('/users/','')
                // getting that user by id -- 2
                const User = userdata.find( (user , i )=> {
                    if (user.id == id) {
                        // delete the accunt by splice method and index of the acc --3
                        userdata.splice(i , 1)
                        return  true // return true to get into the coundition
                    }
                    return undefined
                } )
                
                // if the account has ben deleted that coundition will run because the (User) retrun true if (user.id == id)  -- 4
                if (User) {
                    console.log('Account has ben Deleted');
                    //  writeStream.write( JSON.stringify(userdata) )
                    // -----------------------------------------------------
                    // -----------------------------------------------------
                    // -----------------------------------------------------
                    // --- end the stream with respons -- 5
                    res.writeHead(202 , {'content-type':'application/json'})
                    res.end( JSON.stringify(
                        {
                            message : 'Account has ben Deleted'
                        }
                    ) )
                    
                }else{
                    //  writeStream.write( JSON.stringify(userdata) )
                    // didnt find the user with that id 
                    res.writeHead(404 , {'content-type':'application/json'})
                    res.end( JSON.stringify(
                        {
                            message : 'User Not Found'
                        }
                    ) )
                }
                // at the end will update the info the changed in the json file to save -- 6
                writeStream.write( JSON.stringify(userdata) )
            }else{
                // if json file has no data
                res.end('ther is no data')
            }
        } )
        
    }
    // --------------------------------------------------------------
    // --------------------------------------------------------------
    // --------------------------------------------------------------
    // 4. Create an API that gets all users from the JSON file. (1 Grade)
    if (req.method === 'GET' & req.url === '/users' ) {
        req.on('data' , (chunk)=>{})

        req.on('end' , ()=>{
            res.writeHead(202,{'content-type':'application/json'})
            res.end( JSON.stringify(userdata) )
        } )
    }
    // --------------------------------------------------------------
    // --------------------------------------------------------------
    // --------------------------------------------------------------
    // 5. Create an API that gets User by ID. (1 Grade)
    if (req.method === 'GET' & req.url.startsWith('/user/')) {
        req.on('data',(chunk)=>{})
        req.on('end',()=>{

            if (userdata.length > 0) {
                // getting id from url -- 1
                const id = req.url.replace('/user/','')
                // getting that user by id -- 2
                const User = userdata.find( (user , i )=> user.id == id )
                // makeing sure ther user with that id -- 3
                if (User) {
                    // --- end the stream with respons has user data -- 4
                    res.writeHead(202 , {'content-type':'application/json'})
                    res.end( JSON.stringify(
                        {
                            data : User
                        }
                    ) )
                    
                }else{
                    // didnt find the user with that id 
                    // writeStream.write( JSON.stringify(userdata) )
                    res.writeHead(404 , {'content-type':'application/json'})
                    res.end( JSON.stringify(
                        {
                            message : 'User Not Found'
                        }
                    ) )
                }
                // at the end will update the info the changed in the json file to save -- 5
                writeStream.write( JSON.stringify(userdata) )
            }else{
                // if json file has no data
                res.end('ther is no data')
            }
        })
    }
    //------------- at last sory for the Bad english :) 
} )

server.listen(port , ()=>{
    console.log(`server is running on port ${port} `);
    
})


// ----------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------

// Part3: Node Internals (3 Grades):



//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------


// 1. What is the Node.js Event Loop? (0.5 Grade)

/*
الجاهزه للتنفيذ و يرسلها الي ل(call backs ) هوا مسؤل عن ارسال ال   
excution stack او call task

و تعتمد المهمات علي ال 
Event Loop Phases
و اللذي يكون علي حسب الاولويه
ولاكن ال 
microtask queue
مش بتخش في ال 
Event Loop Phases

the event loop responsible on handeling tasks comeing from libuv in the queus then the event loop send it to the excution stack or call stack
this queus depend on type of that task or oprations and from that the event loop decides the priority to this queue




//  nextTick queue and microtasks queue reCheck after ech phase

*/

//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------

// 2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade)

/*
    libuv is c++ library that helps node.js in async oprations 
    have 4 threeds up to 1024


    What Role Does It Play in Node.js : handeling the async oprations like (fs - Cryptify - compressed Zlib - ....) and its more like async task/opration maniger/handeler
    and after the task finsh the libuv take the call back of this task and send it to its queue depind on type of this task

*/



//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
// 3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade)

/*
    Node.js Handle Asynchronous :

    after the main threed of the node execute the sync code he assign the async opration to the libuv and the libuv have 4 threeds called worker threeds 
    from here the libuv Manage this oprations like io oprations( fs / http / networks  )
    after this oprations finsh and ready to execute the libuv send it to the queue
    and from here the event loop take over the procces

*/

//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------
// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade)


/*
    _Call Stack : is the main threed of the node.js execute the call backs one by one after executeing sync code 
    // ================================================================
    _Event Queue : its multiple queues that some of them part of the Event Loop Phases like ( Timers / io oprations /  Check setImmediate )
    and ther microtask queue that not part of the Event Loop Phases
    - every Queue that responsible on type of oprations like microtask is responsible for promises
    Timers queue responsible set time out and others 
    type of queue :

    // 1---- nextTick queue
    // 2---- microtasks queue
    // 3---- TimersOprations
    // 4---- IO Operations / thread poll
    // 5---- check setImmediate
    // 6---- OS Operations
    // ================================================================
    _Event Loop : is the coordinator between Event Queue and Call Stack 
    his roll is take the call back from the Queue depind on the Priority and send it to the excution stack or the call stak Of course that come after checking on if the call stack is Empty 

*/

//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------

// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)

/*
Thread Pool or the workers threeds is responsible on do the async task/oprations like (io oprations{fs / http / networks } )
we can set its Size by UV_THREADPOOL_SIZE 
the default size is : 4
max size is : 1024

*/

//----------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------

// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade)

/*
Node.js Handle Blocking and Non-Blocking Code by execute the Non-Blocking useing the singel threed (main threed)
and if this threed faced Blocking code He hand it over to the libuv to manage it and supervise it and after the Code being ready for excution the libuv send the call back of this code to the queu and from hir the event loop take over and he see if the call stake is empty and send that call back form the queu and depind on the priority
after the event loop send that call back to the call stack whare the single threed is at and he will execute this call back

*/



//----------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------


// note : sorry for the bad english


// --------------------------------------------------------------------------------------------------

//extensions

// const fs = require("fs");



// console.log("A");

// setTimeout(() => {
//   console.log("B");
// }, 0);//SS

// setImmediate(() => {
//   console.log("C");
// });//SS

// Promise.resolve().then(() => {
//   console.log("D");
// });

// process.nextTick(() => {
//   console.log("E");
// });



// fs.readFile(__filename, () => {
//   console.log("F");

//   Promise.resolve().then(() => {
//     console.log("G");
//   });//SS

//   process.nextTick(() => {
//     console.log("H");
//   });

//   setImmediate(() => {
//     console.log("I");
//   });

//   setTimeout(() => {
//     console.log("J");
//   }, 0);
// }); //FF

// console.log("K");



// ----------- solution ( soudo code )


// -----------------------------------------------------------
//  Sync code (Call Stack)
//  A -> K -> E -> D -> B -> C -> F -> H -> G -> I -> J
// -----------------------------------------------------------
// A K E D B C F H G I J
// -----------------------------------------------------------
// ---- Priority Queues (NOT phases)
// - process.nextTick queue = [ ]
// - microtask queue  = [ ]
// -----------------------------------------------------------

// -----------------------------------------------------------
//  Event Loop Phases (libuv)

// 1- Timers = [  ]

// check for Priority Queues after that ++++++++

// 2- Pending Callbacks = [ ]

// check for Priority Queues after that ++++++++

// 3- Idle / Prepare = [ ]

// check for Priority Queues after that ++++++++

// 4- io oprations / threed Poll = [ ]

// check for Priority Queues after that ++++++++

// 5- Check setImmediate = [  ]

// check for Priority Queues after that ++++++++

// 6- Close Callbacks event = [ ]

// check for Priority Queues after that ++++++++
// -----------------------------------------------------------



// 1---- nextTick queue
// 2---- microtasks queue
// 3---- TimersOprations
// 4---- IO Operations / thread poll
// 5---- check setImmediate
// 6---- OS Operations

// output (A -> K -> E -> D -> B -> C -> F -> H -> G -> I -> J)