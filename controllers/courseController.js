const courses = require("../data/courses");

const getAllCourses = (req, res) => {
    res.status(200).json(courses);
};

const getCourseById = (req, res) => {
    const id = Number(req.params.id);

    const course = courses.find(
        (course) => course.id === id
    );

    if (!course) {
        return res.status(404).json({
            message: "Course not found",
        });
    }

    res.status(200).json(course);
};

const createCourse = (req, res) => {
    const { title, instructor, duration } = req.body;

    const newCourse = {
        id:
            courses.length > 0
                ? courses[courses.length - 1].id + 1
                : 1,
        title,
        instructor,
        duration,
    };

    courses.push(newCourse);

    res.status(201).json({
        message: "Course created successfully",
        course: newCourse,
    });
};

const updateCourse = (req, res) => {
    const id = Number(req.params.id);

    const course = courses.find(
        (course) => course.id === id
    );

    if (!course) {
        return res.status(404).json({
            message: "Course not found",
        });
    }

    const { title, instructor, duration } = req.body;

    course.title =
        title || course.title;

    course.instructor =
        instructor || course.instructor;

    course.duration =
        duration || course.duration;

    res.status(200).json({
        message: "Course updated successfully",
        course,
    });
};

const deleteCourse = (req, res) => {
    const id = Number(req.params.id);

    const index = courses.findIndex(
        (course) => course.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Course not found",
        });
    }

    const deletedCourse =
        courses.splice(index, 1);

    res.status(200).json({
        message: "Course deleted successfully",
        course: deletedCourse[0],
    });
};

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
};