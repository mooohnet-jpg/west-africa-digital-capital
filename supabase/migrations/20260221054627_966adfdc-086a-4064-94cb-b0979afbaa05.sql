-- Enable realtime for profiles table (for admin notification bell)
ALTER PUBLICATION supabase_realtime ADD TABLE public.profiles;