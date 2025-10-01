const prompt = require('prompt-sync')()
const business = require('./business')
const express = require('express')
const app = express()

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }))



app.get('/', (req, res) => {
    res.sendFile(__dirname + '/main.html')
})

app.get('/courses', async (req, res) => {
    try {
        let courses = await business.allCourses()
        let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>All Courses</title>
</head>
<body>
    <h1>All Courses</h1>
    <table>
        <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Capacity</th>
        </tr>`
        
        for (let course of courses) {
            html += `
        <tr>
            <td>${course.code}</td>
            <td>${course.name}</td>
            <td>${course.capacity}</td>
        </tr>`
        }
        
        html += `
    </table>
</body>
</html>`
        
        res.send(html)
    } catch (error) {
        res.status(500).send('Error loading courses')
    }
})

// Route to show the find course form
app.get('/find-course', (req, res) => {
    let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Find Course</title>
</head>
<body>
    <h1>Find Course</h1>
    <form action="/course-details" method="GET">
        <label for="code">Course Code:</label>
        <input type="text" id="code" name="course_id" required>
        <button type="submit">Find</button>
    </form>
</body>
</html>`
    res.send(html)
})

// Route to show course details based on the form submission
app.get('/course-details', async (req, res) => {
    try {
        let courseCode = req.query.course_id
        let course = await business.findCourse(courseCode)
        
        let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Course Details</title>
</head>
<body>
    <h1>Course Details</h1>`
    
        if (course) {
            html += `
    <p>Course Code: ${course.code}</p>
    <p>Name: ${course.name}</p>
    <p>Capacity: ${course.capacity}</p>`
        } else {
            html += `
    <p>Not found</p>`
        }
        
        html += `
</body>
</html>`
        
        res.send(html)
    } catch (error) {
        res.status(500).send('Error finding course')
    }
})

// Route to show the update course capacity form
app.get('/update-course', (req, res) => {
    let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Update Course Capacity</title>
</head>
<body>
    <h1>Update Course Capacity</h1>
    <form action="/update-course" method="POST">
        <label for="code">Code:</label>
        <input type="text" id="code" name="code" required><br><br>
        
        <label for="capacity">Capacity:</label>
        <input type="number" id="capacity" name="capacity" required><br><br>
        
        <button type="submit">Update</button>
    </form>
</body>
</html>`
    res.send(html)
})

// Route to handle the update course capacity form submission
app.post('/update-course', async (req, res) => {
    try {
        let { code, capacity } = req.body
        let success = await business.updateCapacity(code, parseInt(capacity))
        
        let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Update Result</title>
    <script>
        setTimeout(function() {
            window.location.href = '/';
        }, 2000);
    </script>
</head>
<body>`

        if (success) {
            html += `<p>The capacity was updated</p>`
        } else {
            html += `<p>The course capacity could not be changed</p>`
        }
        
        html += `
    <p>Redirecting to main page in 2 seconds...</p>
</body>
</html>`
        
        res.send(html)
    } catch (error) {
        res.status(500).send('Error updating course capacity')
    }
})

// Start the Express server
app.listen(8000, () => {
    console.log('Express server listening on port 8000')
})
