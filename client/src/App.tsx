
import AppRoutes from './routes/AppRoutes';
import AuthInitializer from './features/auth/AuthInitializer';

export default function App() {
  return (
    <AuthInitializer>
      <AppRoutes />
    </AuthInitializer>
  );
}
