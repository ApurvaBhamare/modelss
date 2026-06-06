module.exports = (sequelize, DataTypes) => {
  const UserRole = sequelize.define("UserRole", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: "Users",
        key: "id"
      }
    },

    role_id: {
      type: DataTypes.INTEGER,
      references: {
        model: "Roles",
        key: "id"
      }
    },

    created_by: DataTypes.INTEGER,
    updated_by: DataTypes.INTEGER
  });

  return UserRole;
};