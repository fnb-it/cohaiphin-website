import { CoffeeSite } from '../components/coffee-site';
import { OrganizationSchema } from '../components/organization-schema';

export default function Page() {
  return (
    <>
      <OrganizationSchema />
      <CoffeeSite />
    </>
  );
}
