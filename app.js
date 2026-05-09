// var selectCompany=["IOS", "Adroid", "Mac", "Windows"]

// document.write("<select>")

// for(var i=0; i<selectCompany.length;i++){

// document.write("<option value="+selectCompany[i]+">"+selectCompany[i]+"</option>")

// }

// document.write("</select>")




// var smitCourses=[

//     ["HTML", "CSS", "JS", "React", "React Native"],
//     ["Grapics Design", "UI/UX", "Logo Design"],
//     ["Python", "AI", "Data Science", "Machine Learning"]
// ]

// // document.write("Data is "+smitCourses[0][3])

// for(var i=0; i<smitCourses.length; i++){

//     document.write("Course List "+(i+1)+" "+smitCourses[i]+" </br>")

//       for(var k=0; k<smitCourses[i].length;k++){
       
//         document.write("Module No: "+(k+1)+" Subject : "+smitCourses[i][k]+" <br> ")

//       }

//       document.write("<hr>")


// }

var input=+prompt("Enter courses numbers")
var coursesName=[]
var moduleNamesList=[]

for(var i=0; i<input; i++){

      var nameCourse=prompt("Enter Course Name :")
      coursesName.push(nameCourse)

}

for(var j=0; j<coursesName.length;j++){

    document.write("Course Name : "+coursesName[j]+"<br>")
    var ModuleNo=prompt("Enter No. of Module of this course: "+coursesName[j])

    moduleNamesList[j]=[]

    for(var k=0; k<ModuleNo; k++){

        var moduleName=prompt("Enter Module Name : "+k+" :")
        moduleNamesList[j].push(moduleName)

    }

}

for(var i=0;i<coursesName.length;i++){
    document.write("<h1>Course Name : "+coursesName[i]+"</h1>")
    document.write("<select>")
    for(var j=0;j<moduleNamesList[i].length;j++){
        document.write("<option>"+moduleNamesList[i][j]+"</option>")
    }
    document.write("</select>")
}