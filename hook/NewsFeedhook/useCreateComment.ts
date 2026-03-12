import { TSCommentSchema } from '@/components/Quotecomment/type';
import { GETQOUTEBYID_SHOW_QUERY_KEY, NEWSFEED_SHOW_QUERY_KEY } from '@/config/queryKeyConfig';
import { createCommentRequest } from '@/services/createCommentRequest';
import { ErrorType } from '@/types';
import { commentSchema } from '@/utils/validation/commentValidationSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useGetUserInfo } from '../UserHook/useGetUserInfo';
export const useCreateComment = (quoteId:number,) => {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
  } = useForm<TSCommentSchema>({
    resolver: zodResolver(commentSchema),
  });

  const commentMutation = useMutation({
    mutationFn: (data: TSCommentSchema) => {
      return  createCommentRequest(quoteId, data)
    },
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: [NEWSFEED_SHOW_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [GETQOUTEBYID_SHOW_QUERY_KEY] });
    },
    onError: (error: ErrorType) => {
      console.log(error?.response?.data);
    },
  })

  const onSubmit = (data: TSCommentSchema) => {
    commentMutation.mutate(data)
  }
  const {data} = useGetUserInfo()


  return {
    onSubmit,
    handleSubmit,
    register,
    data
  }

}