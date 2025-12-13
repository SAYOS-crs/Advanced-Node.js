const path = require('node:path')
// ------------------------------------------
const fs = require('node:fs')
// ------------------------------------------
// ------------------------------------------
const {EventEmitter} = require('node:events')
const Event = new EventEmitter()
// ------------------------------------------
const os = require('node:os')
// 1. Write a function that logs the current file path and directory. (0.5 Grade)
// • Output Example:{File:“/home/user/project/index.js”, Dir:“/home/user/project”}
//---------solution


// const GetPath = ()=>{    console.log(__dirname);
//     console.log(__filename);}
//     GetPath()
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 2. Write a function that takes a file path and returns its file name. (0.5 Grade)
// • Input Example: /user/files/report.pdf
// • Output Example:"report.pdf"
//---------solution

// function GetFilePath(FilePath) {
//     console.log(path.basename(FilePath));
    
// }
// GetFilePath('folder1/folder2/file.txt')

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 3. Write a function that builds a path from an object (0.5 Grade)
// • Input Example: { dir: "/folder", name: "app", ext: ".js"}
// • Output Example: “/folder/app.js”

//---------solution

// function ConvertPathObject(PathObject) {
//     console.log(PathObject);
//     console.log('/////////////////// converting to path /////////////////////////////');
//     console.log( path.format(PathObject) );
// }
// ConvertPathObject( path.parse(__filename) )

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 4. Write a function that returns the file extension from a given file path. (0.5 Grade)
// • Input Example: /docs/readme.md"
// • Output Example: “.md”

//---------solution

// function GetExtensionOfFilePath(FilePath) {
//     console.log( path.extname(FilePath) );
    
// }
// GetExtensionOfFilePath(__filename)

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
// • Input Example: /home/app/main.js
// • Output Example: { Name: “main”, Ext: “.js” }

// ----------- solution

// function parsesPath(FilePath) {
//     const PathObject = path.parse(FilePath)
//     console.log(PathObject.name , PathObject.ext);
    
// }

// parsesPath(__filename)



//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------


// 6. Write a function that checks whether a given path is absolute. (0.5 Grade)
// • Input Example: /home/user/file.txt
// • Output Example: true

// -------- solution

// function IsAbsolute(g_PATH) {
//     console.log( path.isAbsolute(g_PATH) );
    
// }
// IsAbsolute( path.basename(__filename) )
// IsAbsolute(__filename)

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 7. Write a function that joins multiple segments (0.5 Grade)
// • Input:"src","components", "App.js"
// • Output Example: src/components/App.js

// -------- solution

// function ConcatPath(...P) {
//     console.log( path.join(...P) );
    
// }
// ConcatPath('src' , 'app' , 'proxy.tsx')

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
// • Input Example: ./index.js
// • Output Example: /home/user/project/src/index.js

// ------- solution

// function resolvesPath(rPath) {
//     console.log(rPath);
//     // ////////////////////////////////////
//     console.log( path.resolve(rPath) );
    
// }
// resolvesPath( path.basename(__filename) )


//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 9. Write a function that joins two paths. (0.5 Grade)
// • Input Example: /folder1, folder2/file.txt
// • Output Example: /folder1/folder2/file.txt

// ------- solution


// function ConcatThatPath(...P) {
//     console.log( path.join(...P) );
    
// }
// ConcatThatPath('/folder' , '/folder1/file.tsx')

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 10. Write a function that deletes a file asynchronously. (0.5 Grade)
// • Input Example: /path/to/file.txt
// • Output Example: The file.txt is deleted.

// ------- solution

// const FilePath = path.resolve('./test.txt')

// function DeleteFile(P) {
//     fs.unlink(P , (error)=>{
//         if (!error) {
            
//             console.log(`file ${ path.basename(FilePath) } deleted succesfly`);
//             return;
//         }
//         console.log(error);
//     })
// }
// DeleteFile(FilePath)

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 11. Write a function that creates a folder synchronously. (1 Grade)
// • Output Example: “Success”

// ------- solution


// function CreateFolder() {
//     const  FolderPath = path.resolve('./Folder1/folder22')
//     fs.mkdir(FolderPath , {recursive : true} , (error)=>{
//         if (!error) {
//             console.log('file created succesfly');
//             return
//         }
//         console.log(error);
//     })
// }
// CreateFolder()

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
// • Output Example: Welcome event triggered!

// -------- solution

// Event.on('start' , (c1 )=>{ 
//     console.log(`Welcome ${c1} ♥ ♥`);
    
// })

// Event.emit('start' , 'Eslam')

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 13. Emit a custom "login" event with a username parameter. (0.5 Grade)
// • Input Example:"Ahmed"
// • Output Example: “User logged in: Ahmed”

// ----------- solution

// Event.on('login' , (username)=>{
//     if (username) {
//         console.log(`User logged : ${username}`);
//         return
//     }
//     console.log('username is required');
    
    
// })

// Event.emit('login', 'Ahmed')

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 14. Read a file synchronously and log its contents. (1 Grade)
// • Input Example:"./notes.txt"
// • Output Example: the file content => “This is a note.”

// ---------- solution

// function ReadFiles() {
//     const FilePath = path.resolve('./test.txt')
//     fs.readFile(FilePath  , (error , data)=>{
//         if (!error) {
//             console.log(data.toString());
//             return
//         }
//         console.log(error);
        
//     })


// }
// ReadFiles()

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 15. Write asynchronously to a file. (1 Grade)
// • Input: path:"./async.txt", content:"Async save"

// ------- solution

    // const FilePath = path.resolve('./test.txt')

    // try {
    //     fs.writeFileSync(FilePath , '-- hello rote' , {flag : 'a'})
    //     console.log('done');
        
    // } catch (error) {
    //     console.log(error);
        
    // }

//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 16. Check if a directory exists. (0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: true

// ------------- solution 


// const FilePath = path.resolve('./test.txt')

// console.log(fs.existsSync(FilePath));


//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------

// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// • Output Example: {Platform: “win32”, Arch: “x64”}

// ------------- solution 


// console.log(`Platform : ${os.platform()} | Arch : ${os.arch()} ` );
