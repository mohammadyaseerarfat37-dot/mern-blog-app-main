import React, { useState } from 'react';
import FileBase64 from 'react-file-base64';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useForm, Controller } from 'react-hook-form';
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
import { createPost } from '../redux/reducers/post';

const categories = ['Frontend', 'Backend', 'Mobile', 'React', 'Vue', 'JavaScript', 'Fun', 'Gaming'];

const AddPostForm = ({ isOpen, onClose }) => {
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();
  const {
    register,
    formState: { errors, isSubmitting },
    control,
    handleSubmit,
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await dispatch(createPost({ ...data, image: file }));
      toast.success('Blog successfully added!');
      handleClose();
    } catch (error) {
      toast.error(error.message || 'Something went wrong');
    }
  };

  const handleClose = () => {
    reset();
    setFile(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="xl">
      <ModalOverlay backdropFilter="blur(10px)" />
      <ModalContent borderRadius="2xl" overflow="hidden">
        <ModalHeader borderBottom="1px solid" borderColor="whiteAlpha.100" py={6}>
          <VStack align="flex-start" spacing={1}>
            <Text fontSize="2xl" fontWeight="800" fontFamily="heading">Create New Story</Text>
            <Text fontSize="sm" fontWeight="normal" color="gray.500">Share your thoughts with the world.</Text>
          </VStack>
        </ModalHeader>
        <ModalCloseButton mt={4} />
        
        <ModalBody py={8}>
          <form id="add-post-form" onSubmit={handleSubmit(onSubmit)}>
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
                  defaultValue={categories[0]}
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
                  borderColor="whiteAlpha.200"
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
          <Button variant="ghost" mr={3} onClick={handleClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="add-post-form"
            colorScheme="brand"
            isLoading={isSubmitting}
            px={8}
          >
            Publish Story
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddPostForm;
