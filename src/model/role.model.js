module.exports = (sequelize, DataTypes) => {
  const Role = sequelize.define("Role", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    role_name: DataTypes.STRING,
    short_code: DataTypes.STRING,
    is_deleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    created_by: DataTypes.INTEGER,
    updated_by: DataTypes.INTEGER
  });

  return Role;
};