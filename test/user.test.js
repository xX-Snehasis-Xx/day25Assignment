const request =
    require("supertest");

const chai =
    require("chai");

const expect =
    chai.expect;

const app =
    require("../app");

describe(
    "User API Integration Tests",
    () => {

        describe(
            "GET /api/users",
            () => {

                it(
                    "should return all users",
                    async () => {

                        const response =
                            await request(
                                app
                            )
                                .get(
                                    "/api/users"
                                );

                        expect(
                            response.status
                        ).to.equal(
                            200
                        );

                        expect(
                            response.body
                        ).to.be.an(
                            "array"
                        );
                    }
                );

            }
        );

        describe(
            "POST /api/users",
            () => {

                it(
                    "should create a user",
                    async () => {

                        const response =
                            await request(
                                app
                            )
                                .post(
                                    "/api/users"
                                )
                                .send({
                                    name: "Alice",
                                    email:
                                        "alice@test.com",
                                });

                        expect(
                            response.status
                        ).to.equal(
                            201
                        );

                        expect(
                            response.body
                                .name
                        ).to.equal(
                            "Alice"
                        );
                    }
                );

                it(
                    "should fail when name is missing",
                    async () => {

                        const response =
                            await request(
                                app
                            )
                                .post(
                                    "/api/users"
                                )
                                .send({
                                    email:
                                        "test@test.com",
                                });

                        expect(
                            response.status
                        ).to.equal(
                            400
                        );

                        expect(
                            response.body
                                .error
                        ).to.equal(
                            "Name is required"
                        );
                    }
                );

                it(
                    "should fail when email is missing",
                    async () => {

                        const response =
                            await request(
                                app
                            )
                                .post(
                                    "/api/users"
                                )
                                .send({
                                    name:
                                        "Alice",
                                });

                        expect(
                            response.status
                        ).to.equal(
                            400
                        );

                        expect(
                            response.body
                                .error
                        ).to.equal(
                            "Email is required"
                        );
                    }
                );

            }
        );

    }
);