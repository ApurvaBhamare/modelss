// const User = require("./user.model")(sequelize, DataTypes);
// const Role = require("./role.model")(sequelize, DataTypes);
// const UserRole = require("./userRole.model")(sequelize, DataTypes);

// User.belongsToMany(Role, {
//   through: UserRole,
//   foreignKey: "user_id"
// });

// Role.belongsToMany(User, {
//   through: UserRole,
//   foreignKey: "role_id"
// });

// module.exports = {
//   User,
//   Role,
//   UserRole
// };
const User = require("./user.model")(sequelize, DataTypes);
const Role = require("./role.model")(sequelize, DataTypes);
const UserRole = require("./userRole.model")(sequelize, DataTypes);

User.belongsToMany(Role, {
  through: UserRole,
  foreignKey: "user_id"
});

Role.belongsToMany(User, {
  through: UserRole,
  foreignKey: "role_id"
});

module.exports = {
  User,
  Role,
  UserRole
};