const users =
    require("../data/users");

const getUsers = (
    req,
    res
) => {
    res.status(200).json(users);
};

const createUser = (
    req,
    res
) => {

    const { name, email } =
        req.body;

    const newUser = {
        id: users.length + 1,
        name,
        email,
    };

    users.push(newUser);

    res.status(201).json(newUser);
};

module.exports = {
    getUsers,
    createUser,
};