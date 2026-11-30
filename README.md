BACKEND
----------------
1. Backend of a web app is the server-side part of the application that users do not directly see.It handles logic, database operations, authentication, APIs, and communication between frontend and database
2. Main Responsibilities of Backend
    - Server Logic
    - Database Management
    - Authentication & Security
    - APIs
    - Business Logic
3. Popular Backend Technologies : Javascript (Node.js), Python, PHP, Java, C# ...
    - Frameworks : Express.js, NextJS, Django, Laravel, Spring Boot...
    - Database Used with Backend : MongoDB, MYSQL, PostgreSQL, Firebase, SQLite ...
    # Note1:json-server is not a dB.it mimics the behavior of a database 
    # Note2:When you use a library, you are in control of the application flow. You decide when and where to call the library's functions. When you use a framework, the framework is in control of the flow. It provides the skeleton and architecture, and it calls your code at specific points to fill in the blanks. eg:An easy analogy is building a house: Using a library is like buying ready-made furniture from a store; you choose where to place it in your house. Using a framework is like buying a pre-built house structure; you can choose the paint color and decorations, but you cannot easily change where the kitchen or bathroom is located.

DATABASE
------------
1. a database is an organized collection of data stored electronically so it can be easily accessed, managed, and updated
2. Types of Databases
    - Relational Database (SQL Based)
    - NoSQL Database
3. SQL : Structured Query Language - used to interact with relational dB
    - Here data are stored as table
    - Row (Record):one entry in table indicate one item stored in table
    - Column (Field) :Attribute of data dtored in table
    - Primary Key : unique key of a field
    - Foreign Key : used to refer in another table, it always primary key of a table

MONGODB
-------------
1. MongoDB is NOSql, Document-oriented db, that store data in JSON like format(BSON) instead of table
2. Features
    - Schema-less (flexible structure)
    - Scalable
    - Designed for modern app
3. Key Features
    - Database : A container for Collections
    - Collection : Equalent to table in SQL
    - Document : A single record (JSON-like Object) in collection
    - BSON : Binary Version of JSON used internally
    - _id Field : Every document has a unique Key
4. CRUD Operations
        - Read : To get documents from collection
            - find() : used to all documents, usage : collection-name.find(), to query from collection: find(condition), filter documents based on condition, condition is always written as object.
            - findOne(condition) : used to get single document
        - Create : To insert document in to the collection
            - insertOne(document) : used to insert one document in to a collection, document can be an object
            - insertMany([document1, doc2,...]) : usec to insert multiple documents at a time in to an collection
        - Update : To edit document from a collection
            - updateOne({filter}:{update-query:{field: value}}) : used to update single document
            - updateMany({filter}, {$update-query:{field: value}}) : used to update multiple documents at the sametime
        - Delete : To remove document from a collection'
            - deleteOne() : used to remove single document
            - deleteMany() : used to remove multiple documents
5. Query Operators
    - Comparison : syntax - {field:{comparison-query:value}}
        - ex: $eq, $ne, $gt, $gte, $lt, $lte, $in
    - Logical : syntax - {logical-query:[{field1:value1},{field2:value2}]}
        - ex: $and, $or, $nor, $not
    - Evaluation : syntax - {field:{evaluation-query:value}}
        - ex: $regex, $text, $where, $options
        $options- to make insensitive $options:'i'
            -eg: {field:{evaluation-query:value,$options:'i'}}
6. Additional Operations : count(), sort(), limit()
7. Update operators
    - Field : $inc, $set, $unset, $rename, $currentDate
    - Array : $pop, $pull, $addToSet, $push
8. Indexing : used to make data searching faster in MongoDB.
    - Why use indexing : Faster find() queries, sorting, Improves search by fields, Better performance for large data
    - Syntax : db.collection.createIndex({fieldName:1})
9. Schema Design : Structure of Collection
    - Embedded Schema Design : add entire document details in to it
    - Referenced Schema Design : using Primary & Foreign Key for reference
10. Aggregation : used to process and transform data inside dB, It is used for reports, analytics, filtering, grouping, sorting.
 - Syntax : db.collection.aggregate([{stage1}, {stage2}])
 - MongoDB uses pipeline stages. $match, $group, $sort, $project, $limit, $skip, $lookup
 - $lookup : to join collections
    - syntax : db.collection-name.aggregate([
            {
            $lookup:{
                    from:"users",
                    localField: "userId",
                    foreignField: "_id",
                    as: "userDetails
                    }
            }
            ])
        # note : 
        # MongoDB Atlas:the fully managed service for MongoDB deployments in the cloud
        # MongoDB Enterprise:the subscription-based,self managed version of MongoDB
        # MongoDB community:the source-available,free-to-use,and self-managed version of MongoDB

NODE JS
----------------
1. Node.js core = Runtime + Event Loop + Async + Modules + server + APIs
2. Features
    - Fast performance : it uses V8 engine
    - Asynchronous & non-blocking : file reading, API requests, Database queries
    - Single Threaded with event loop : Asynchronous functions handled smoothly
    - Scalable
    - Huge package ecosystem
    - Cross-platform
    - real-time comm : often used with Socket.IO
    - easy API development
    - Open source
    - JSON friendly
    - streaming support
3. Core concepts in Node.js
    - Runtime environment : node js allows js to run outside the browser
    - event loop : node js uses event loop to handle multiple requests efficiently
    - non-blocking I/O : node.js doesnot wait foer one task to finish before starting another
    - Modules : Node.js code is organized using modules.
        -built-in modules :http,fs,path,os
    - CommonJS (require/module.exports):used to import/export files.(here we sue ES5 version so we use require/module.exports instead of import/export)
    - HTTP Server : create server using http.
    - Asynchronous programming : Callback, Promise, async/await
    - File system :Read/write files using fs
    - Streams : used to handle large files efficiently
    - Buffer : temporary memory storage for binary data.used in file upload, streams, network data
    - NPM (Node PAckage Manager) : npm is used to install packages.
    - Global : Node.js global object containing built-in variables/functions.It can be used in node app without import/export, ex:console,setTimeout,process...
    - process : its a nodejs global object which provides information and control over the current running Node.js application
    - Environmental variable : are secret data or configuration of an application, to hold env variables we have to create .env files, it can be accessed via process.env in node app

# STEPS TO CREATE A EXPRESS SERVER
------------------------------------
1. create a folder to hold all files of project
2. create project configuration file using create package.json file : use command : npm init -y
3. update package.json file script by adding start as "node index.js", where index.js is the main entry file of project
4. INstall packages : express, cors, dotenv, mongoose, jsonwebtoken, multer
5. create .env file to hold project secret/configuration data
6. create .gitignore file to add files/folder to avoid to adding into git
7. create index.js file where we define express server
    - import all packages/files (express, cors, dotenv, db.js file, allRoutes.js file)
    - create server using express package
    - enable cors in server
    - use routes in server
    - setup port for server app
    - start server to listen client request to that port/available server in internet
    - resolve API (get request to http://localhost:3000/) using express
        - syntax : server.httpRequest(url, callback) , use callback to define the logic to solve the API
8. to run the server : use command : node index.js

# EXPRESS JS
---------------------
- fast minimal flexible web framework for node js
- easy routing, middleware support,rest api creatrion,fast development,large ecosystem,works with mongodb
# MVC ARCHITECTURE OF EXPRESS SERVER
-----------------------------------------------
- MVC architecture of Express server (Node.js) : it is a design pattern used to organize Express.js applications cleanly and professionally.
    - M(model) : Handles database logic.
    - V(View) : Handles UI/frontend display.
    - C(Controller) : Handles business logic.(receives request => process data => sends response)

# MONGOOSE
--------------------
1. to connect Node.js with MongoDB, the most common way is using MOngoose
2. Mongoose is an open-source object data modeling (ODM) library for MongoDB,designed for use in asynchronous Node.js
3. Uses
    - structured schema-based solution to model application dtaa
    - built-in validation
    - type casting 
    - middleware to simplify data handling
- # note : there r 2 types of middleware
    - application specific-exexcute for all reqs to this appln
    - router specific- active only for specific router
# JSON web token (JWT) - Node.js authentication - installed on backend
--------------------------------------------------------
1. used to authenticate the client request in node js
2. install jsonwebtoken : npm i jsonwebtoken
3. generate token : sign(payload, password , payload : data to be stored in token)
4. To verify token : verify(token, password) , return an object if token is verified otherwise json web token error...here password-secret key
5. req -> request
   res -> response
   next() -> passes control to next middleware or route

npm react google auth
jwt decode-to decode jwt token
 verify is used to verify token
# Multer - Nodejs middleware installed on backend
---------------------------------------
1. used to handling multipart/form-data, which is primarily used for uploading files
2. install multer : npm i multer
3. Multer adds a body object and a file or files object to the request object, The body object contains the values of the text fields of the form, the file or files object contains the files uploaded via the form.
4. Multer used to define storage space for uploaded files from the request
5. Multer instance can be used in specific router. using its single/multiple according to the number pf uploaded content from the request

# note:whenever u need to authentication or verify token u can use authMiddleare and also a the same time when u need to upload files u can use multerMIddleware