import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Testr extends CustomTypeormEntityBase {
    static tableName = 'testr';
    testr_id = CustomTypeormFields.AutoPK({ db_column: 'testr_id' });
    customer_name = CustomTypeormFields.CharacterString({
        db_column: 'customer_name',
    });
}
