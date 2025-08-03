import { Send } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema, type CommentFormData } from "@/lib/schemas";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../ui/form";
import { useState } from "react";
import { api } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";

type Props = {
  postId: string;
};

const CommentBox = ({ postId }: Props) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      comment: "",
    },
  });

  const queryClient = useQueryClient();

  const handleSubmit = async (data: CommentFormData) => {
    try {
      setIsSubmitting(true);
      await api.post("/items/comments", {
        post: postId,
        comment: data.comment,
      });

      queryClient.invalidateQueries({ queryKey: ["feed"] });
      setIsSubmitting(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex items-center gap-2 pt-4"
      >
        <FormField
          control={form.control}
          name="comment"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input
                  placeholder="Write a comment..."
                  className="flex-1"
                  disabled={isSubmitting}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          disabled={isSubmitting || !form.formState.isValid}
        >
          <Send className="h-5 w-5 text-primary" />
        </Button>
      </form>
    </Form>
  );
};

export default CommentBox;
