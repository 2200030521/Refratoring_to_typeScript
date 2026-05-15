import { fetchInvestorById } from '../models/investorModel';
import { getInvestorNetworth } from '../models/investorModel';
test('Try testing the valid investor', async () => {
    const data = await fetchInvestorById("INV001");
    expect(data).not.toBeNull();
    expect(data.first_name).toBeDefined();
});
test('Try testing valid investor holdings', async () => {
    const data = await getInvestorNetworth("INV001");
    expect(data).not.toBeNull();
});
test('Try testing valid investor holdings', async () => {
    const data = await getInvestorNetworth("INV006");
    expect(data).toBeNull();
});
//api test
