import { useEffect } from "react";
import { useAppDispatch } from "../../store/hooks";
import { useLazyGetMeQuery, useRefreshMutation } from "./authApi";
import { loginSuccess, setAuthInitialized, setCurrentUser } from "./authSlice";

interface Props {
    children: React.ReactNode;
}
export default function AuthInitializer({
    children,
}: Props) {

    const dispatch = useAppDispatch();

    const [refresh] = useRefreshMutation();

    const [getMe] = useLazyGetMeQuery();

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const response = await refresh().unwrap();

                dispatch(
                    loginSuccess({
                        accessToken: response.accessToken,
                        expiresOn: response.expiresOn,
                    })
                );

                // 3. Get currently logged-in user
                const currentUser = await getMe().unwrap();

                // 4. Store current user
                dispatch(
                    setCurrentUser(currentUser)
                );

            } catch {
                // No valid refresh token/session.
                // User remains unauthenticated.
            } finally {
                dispatch(setAuthInitialized());
            }
        };

        initializeAuth();
    }, [refresh, getMe, dispatch]);

    return <>{children}</>;
}
