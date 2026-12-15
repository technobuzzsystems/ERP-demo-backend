'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableInfo = await queryInterface.describeTable('purchase_order_items');
    if (!tableInfo.quantity_rejected) {
      await queryInterface.addColumn('purchase_order_items', 'quantity_rejected', {
        type: Sequelize.DECIMAL(14, 3),
        allowNull: false,
        defaultValue: 0,
      });
    }
    if (!tableInfo.quantity_returned) {
      await queryInterface.addColumn('purchase_order_items', 'quantity_returned', {
        type: Sequelize.DECIMAL(14, 3),
        allowNull: false,
        defaultValue: 0,
      });
    }
  },

  async down(queryInterface) {
    const tableInfo = await queryInterface.describeTable('purchase_order_items');
    if (tableInfo.quantity_returned) {
      await queryInterface.removeColumn('purchase_order_items', 'quantity_returned');
    }
    if (tableInfo.quantity_rejected) {
      await queryInterface.removeColumn('purchase_order_items', 'quantity_rejected');
    }
  },
};
