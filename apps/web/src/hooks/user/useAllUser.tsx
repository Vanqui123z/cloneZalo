import { useAsync } from "./useAsync";
import { userService } from "../../services/userService";

const useAllUser = ()=>{
const { execute, loading, message } = useAsync(
    () =>
      userService.getAllUser().then(res => res.data)
  );

  return {
    dataUser: execute,
    loading,
    message,
  };

}
export default useAllUser

