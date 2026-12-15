'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableInfo = await queryInterface.describeTable('purchase_order_receipt_logs');
    if (!tableInfo.rejection_reason) {
      await queryInterface.addColumn('purchase_order_receipt_logs', 'rejection_reason', {
        type: Sequelize.TEXT,
        allowNull: true,
      });
    }
    if (!tableInfo.return_reason) {
      await queryInterface.addColumn('purchase_order_receipt_logs', 'return_reason', {
        type: Sequelize.TEXT,
        allowNull: true,
      });
    }
  },

  async down(queryInterface) {
    const tableInfo = await queryInterface.describeTable('purchase_order_receipt_logs');
    if (tableInfo.return_reason) {
      await queryInterface.removeColumn('purchase_order_receipt_logs', 'return_reason');
    }
    if (tableInfo.rejection_reason) {
      await queryInterface.removeColumn('purchase_order_receipt_logs', 'rejection_reason');
    }
  },
};
