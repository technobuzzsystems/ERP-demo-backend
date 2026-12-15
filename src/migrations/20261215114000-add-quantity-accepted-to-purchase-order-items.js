'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableInfo = await queryInterface.describeTable('purchase_order_items');
    if (!tableInfo.quantity_accepted) {
      await queryInterface.addColumn('purchase_order_items', 'quantity_accepted', {
        type: Sequelize.DECIMAL(14, 3),
        allowNull: false,
        defaultValue: 0,
      });
    }
  },

  async down(queryInterface) {
    const tableInfo = await queryInterface.describeTable('purchase_order_items');
    if (tableInfo.quantity_accepted) {
      await queryInterface.removeColumn('purchase_order_items', 'quantity_accepted');
    }
  },
};
