import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

const NotFound = () => {
    const location = useLocation();
    const navigate = useNavigate(); // Initialize useNavigate

    // Log the invalid route for debugging or analytics
    useEffect(() => {
        console.error(
            '404 Error: User attempted to access non-existent route:',
            location.pathname
        );
    }, [location.pathname]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-background px-4 py-8">
            <div className="text-center max-w-md w-full">
                <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-red-50 rounded-full flex items-center justify-center">
                        <FiAlertCircle className="text-red-600" size={40} />
                    </div>
                </div>

                <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">404</h1>
                <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">Page Not Found</h2>
                <p className="text-sm sm:text-base text-muted-foreground mb-8 px-4">
                    The page you're looking for doesn't exist or has been moved.
                </p>

                <button
                    onClick={() => navigate('/login')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors font-medium text-sm sm:text-base"
                >
                    <FiHome size={20} />
                    Back to Login
                </button>
            </div>
        </div>
    );
};

export default NotFound;