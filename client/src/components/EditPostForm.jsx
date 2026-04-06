import React, { useState } from 'react';
import FileBase64 from 'react-file-base64';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useForm, Controller } from 'react-hook-form';
import { updatePost } from '../redux/reducers/post';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Textarea,
  Select,
  Button,
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  VStack,
  Box,
  Text,
} from '@chakra-ui/react';

const categories = ['Frontend', 'Backend', 'Mobile', 'React', 'Vue', 'JavaScript', 'Fun', 'Gaming'];

const EditPostForm = ({ post, isOpen, onClose }) => {
  const [file, setFile] = useState(post?.image);
  const dispatch = useDispatch();
  const {
    register,
    formState: { errors, isSubmitting },
    control,
    handleSubmit,
  } = useForm({
    defaultValues: {
      title: post?.title,
      subtitle: post?.subtitle,
      author: post?.author,
      tag: post?.tag,
      content: post?.content,
    }
  });

  const onSubmit = async (data) => {
    try {
      const updatedPost = {
        _id: post._id,
        ...data,
        image: file,
      };
      await dispatch(updatePost({ id: post._id, post: updatedPost }));
      toast.success('Blog successfully updated!');
      onClose();
    } catch (error) {
      toast.error(error.message || 'Something went wrong');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay backdropFilter="blur(10px)" />
      <ModalContent borderRadius="2xl" overflow="hidden">
        <ModalHeader borderBottom="1px solid" borderColor="whiteAlpha.100" py={6}>
          <VStack align="flex-start" spacing={1}>
            <Text fontSize="2xl" fontWeight="800" fontFamily="heading">Edit Story</Text>
            <Text fontSize="sm" fontWeight="normal" color="gray.500">Refine your narrative.</Text>
          </VStack>
        </ModalHeader>
        <ModalCloseButton mt={4} />
        
        <ModalBody py={8}>
          <form id="edit-post-form" onSubmit={handleSubmit(onSubmit)}>
            <VStack spacing={6}>
              <FormControl isInvalid={errors.title}>
                <FormLabel fontWeight="600">Title</FormLabel>
                <Input
                  placeholder="Give your story a catchy title"
                  {...register("title", { required: "Title is required" })}
                />
                <FormErrorMessage>{errors.title?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={errors.subtitle}>
                <FormLabel fontWeight="600">Subtitle</FormLabel>
                <Input
                  placeholder="A brief summary or hook"
                  {...register("subtitle", { required: "Subtitle is required" })}
                />
                <FormErrorMessage>{errors.subtitle?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={errors.author}>
                <FormLabel fontWeight="600">Author Name</FormLabel>
                <Input
                  placeholder="Who's writing this?"
                  {...register("author", { required: "Author name is required" })}
                />
                <FormErrorMessage>{errors.author?.message}</FormErrorMessage>
              </FormControl>

              <FormControl>
                <FormLabel fontWeight="600">Category Tag</FormLabel>
                <Controller
                  name="tag"
                  control={control}
                  render={({ field }) => (
                    <Select {...field}>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </Select>
                  )}
                />
              </FormControl>

              <FormControl isInvalid={errors.content}>
                <FormLabel fontWeight="600">Content</FormLabel>
                <Textarea
                  placeholder="Tell your story..."
                  minH="200px"
                  {...register("content", {
                    required: "Content is required",
                    minLength: { value: 50, message: "At least 50 characters please" }
                  })}
                />
                <FormErrorMessage>{errors.content?.message}</FormErrorMessage>
              </FormControl>

              <FormControl>
                <FormLabel fontWeight="600">Cover Image</FormLabel>
                <Box
                  p={4}
                  border="2px dashed"
                  borderColor="whiteAlpha.100"
                  borderRadius="xl"
                  textAlign="center"
                  _hover={{ borderColor: 'brand.400' }}
                  transition="0.2s"
                >
                  <FileBase64
                    multiple={false}
                    onDone={({ base64 }) => setFile(base64)}
                  />
                  {file && (
                    <Text mt={2} fontSize="xs" color="green.400">✓ Image selected</Text>
                  )}
                </Box>
              </FormControl>
            </VStack>
          </form>
        </ModalBody>

        <ModalFooter bg="whiteAlpha.50" py={6}>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="edit-post-form"
            colorScheme="brand"
            isLoading={isSubmitting}
            px={8}
          >
            Update Story
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default EditPostForm;
