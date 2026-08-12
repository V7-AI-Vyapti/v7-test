import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Testing extends CustomTypeormEntityBase {
    static tableName = 'testing';
    testing_id = CustomTypeormFields.AutoPK({ db_column: 'testing_id' });
    customer_name = CustomTypeormFields.CharacterString({
        db_column: 'customer_name',
    });
}
