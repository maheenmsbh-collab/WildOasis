
import LoadingSpinner from "@/layout/LoadingSpinner";
import { getUser } from "@/services/usersApi";

import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

function RoutesSetting({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  const {
    data: isAuthenticated,
    isLoading,
    isError,
    isSuccess,
  } = useQuery({
    queryFn: getUser,
    queryKey: ["user"],
    retry: false,
  });
  console.log(isAuthenticated)

  if (isLoading) return  <div className="h-screen flex items-center justify-center">
        <LoadingSpinner size="12" />
      </div>

  if (!isAuthenticated || isError) {
    navigate("/login");
  }

  if (isAuthenticated && isSuccess) {
    return children;
  }

  return null;
}

export default RoutesSetting;
