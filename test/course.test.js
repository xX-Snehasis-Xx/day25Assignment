const request = require("supertest");
const chai = require("chai");

const expect = chai.expect;

const app = require("../app");

describe("Course API Tests", () => {

    describe("GET /api/courses", () => {

        it("should return all courses", async () => {

            const response =
                await request(app)
                    .get("/api/courses");

            expect(response.status)
                .to.equal(200);

            expect(response.body)
                .to.be.an("array");
        });

    });

    describe("GET /api/courses/:id", () => {

        it("should return a course", async () => {

            const response =
                await request(app)
                    .get("/api/courses/1");

            expect(response.status)
                .to.equal(200);

            expect(response.body)
                .to.be.an("object");
        });

        it("should return 404 for invalid course", async () => {

            const response =
                await request(app)
                    .get("/api/courses/999");

            expect(response.status)
                .to.equal(404);
        });

    });

    describe("POST /api/courses", () => {

        it("should create a course", async () => {

            const response =
                await request(app)
                    .post("/api/courses")
                    .send({
                        title: "Node.js",
                        instructor: "John",
                        duration: "4 Weeks"
                    });

            expect(response.status)
                .to.equal(201);
        });

        it("should reject missing title", async () => {

            const response =
                await request(app)
                    .post("/api/courses")
                    .send({
                        duration: "4 Weeks"
                    });

            expect(response.status)
                .to.equal(400);

            expect(response.body.error)
                .to.equal(
                    "Course name is required"
                );
        });

    });

    describe("PUT /api/courses/:id", () => {

        it("should update a course", async () => {

            const response =
                await request(app)
                    .put("/api/courses/1")
                    .send({
                        title: "Updated Course",
                        duration: "6 Weeks"
                    });

            expect(response.status)
                .to.equal(200);
        });

        it("should return 404 for invalid course", async () => {

            const response =
                await request(app)
                    .put("/api/courses/999")
                    .send({
                        title: "Test",
                        duration: "4 Weeks"
                    });

            expect(response.status)
                .to.equal(404);
        });

    });

    describe("DELETE /api/courses/:id", () => {

        it("should delete a course", async () => {

            const response =
                await request(app)
                    .delete("/api/courses/1");

            expect(response.status)
                .to.equal(200);
        });

        it("should return 404 for invalid course", async () => {

            const response =
                await request(app)
                    .delete("/api/courses/999");

            expect(response.status)
                .to.equal(404);
        });

    });

});