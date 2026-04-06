import React from 'react';
import {
  Box,
  Flex,
  Button,
  Link,
  useColorModeValue,
  Container,
  HStack,
  useDisclosure,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import Logo from '../images/Logo.jsx';
import AddPostForm from './AddPostForm';
import { LayoutDashboard, Plus } from 'lucide-react';

const Header = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  
  const glassBg = useColorModeValue(
    'rgba(255, 255, 255, 0.8)',
    'rgba(15, 15, 26, 0.8)'
  );
  const borderColor = useColorModeValue('gray.200', 'whiteAlpha.100');

  return (
    <>
      <Box
        as="header"
        position="sticky"
        top="0"
        zIndex="sticky"
        bg={glassBg}
        backdropFilter="blur(10px)"
        borderBottom="1px solid"
        borderColor={borderColor}
        transition="all 0.2s"
      >
        <Container maxW="container.xl">
          <Flex align="center" justify="space-between" h="70px">
            <RouterLink to="/">
              <Logo />
            </RouterLink>

            <HStack spacing={8}>
              <HStack spacing={6} display={{ base: 'none', md: 'flex' }}>
                <Link
                  as={RouterLink}
                  to="/posts"
                  fontWeight="600"
                  fontSize="sm"
                  _hover={{ color: 'brand.500', textDecoration: 'none' }}
                >
                  All Posts
                </Link>
                <Link
                  as={RouterLink}
                  to="/dashboard"
                  fontWeight="600"
                  fontSize="sm"
                  display="flex"
                  alignItems="center"
                  _hover={{ color: 'brand.500', textDecoration: 'none' }}
                >
                  <Box as={LayoutDashboard} size={16} mr={2} />
                  Dashboard
                </Link>
              </HStack>

              <Button
                leftIcon={<Plus size={18} />}
                variant="solid"
                size="md"
                onClick={onOpen}
              >
                Create Post
              </Button>
            </HStack>
          </Flex>
        </Container>
      </Box>

      <AddPostForm isOpen={isOpen} onClose={onClose} />
    </>
  );
};

export default Header;
