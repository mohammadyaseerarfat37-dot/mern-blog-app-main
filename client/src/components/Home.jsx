import React from 'react';
import {
  Box,
  Heading,
  Container,
  Text,
  Button,
  Stack,
  Flex,
  Image,
  useColorModeValue,
  Badge,
  HStack,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <Box position="relative" overflow="hidden">
      {/* Decorative Background Elements */}
      <Box
        position="absolute"
        top="-10%"
        right="-5%"
        w="500px"
        h="500px"
        bg="brand.500"
        filter="blur(150px)"
        opacity="0.15"
        borderRadius="full"
        zIndex="-1"
      />
      <Box
        position="absolute"
        bottom="-10%"
        left="-5%"
        w="400px"
        h="400px"
        bg="purple.500"
        filter="blur(130px)"
        opacity="0.1"
        borderRadius="full"
        zIndex="-1"
      />

      <Container maxW="container.xl" pt={{ base: 20, md: 32 }} pb={{ base: 20, md: 24 }}>
        <Stack direction={{ base: 'column', lg: 'row' }} spacing={10} align="center">
          <Stack flex={1} spacing={{ base: 5, md: 8 }}>
            <HStack>
              <Badge
                px={3}
                py={1}
                variant="subtle"
                colorScheme="brand"
                borderRadius="full"
                textTransform="none"
                display="flex"
                alignItems="center"
              >
                <Box as={Sparkles} size={14} mr={2} />
                The Future of Blogging
              </Badge>
            </HStack>
            
            <Heading
              lineHeight={1.1}
              fontWeight={800}
              fontSize={{ base: '4xl', sm: '5xl', md: '7xl' }}
              fontFamily="heading"
            >
              <Text as="span">Elevate Your</Text>
              <br />
              <Text
                as="span"
                bgGradient="linear(to-r, brand.400, brand.600)"
                bgClip="text"
              >
                Digital Narrative
              </Text>
            </Heading>
            
            <Text
              color={useColorModeValue('gray.600', 'gray.400')}
              fontSize={{ base: 'lg', md: 'xl' }}
              maxW="500px"
              lineHeight="tall"
            >
              A premium space built with the MERN stack and Chakra UI. 
              Experience seamless content management with a modern, 
              glassmorphism-inspired aesthetic.
            </Text>

            <Stack
              spacing={{ base: 4, sm: 6 }}
              direction={{ base: 'column', sm: 'row' }}
            >
              <Button
                as={RouterLink}
                to="/posts"
                size="lg"
                px={8}
                variant="solid"
                rightIcon={<ArrowRight size={20} />}
              >
                Read Articles
              </Button>
              <Button
                as={RouterLink}
                to="/dashboard"
                size="lg"
                px={8}
                variant="outline"
                borderColor="brand.500"
                color="brand.500"
                _hover={{ bg: 'whiteAlpha.100' }}
              >
                Manage Posts
              </Button>
            </Stack>

            <HStack spacing={4} color="gray.500" fontSize="sm" pt={4}>
              <Text>⚡ Built with MongoDB</Text>
              <Text>•</Text>
              <Text>Express</Text>
              <Text>•</Text>
              <Text>React</Text>
              <Text>•</Text>
              <Text>Node</Text>
            </HStack>
          </Stack>

          <Flex
            flex={1}
            justify="center"
            align="center"
            position="relative"
            w="full"
          >
            <Box
              position="relative"
              height={{ base: '300px', md: '500px' }}
              rounded="3xl"
              boxShadow="2xl"
              width="full"
              overflow="hidden"
            >
              <Image
                alt="Hero Image"
                fit="cover"
                align="center"
                w="100%"
                h="100%"
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000"
              />
              <Box
                position="absolute"
                top="0"
                left="0"
                w="100%"
                h="100%"
                bgGradient="linear(to-t, midnight.500, transparent)"
                opacity="0.4"
              />
            </Box>
          </Flex>
        </Stack>
      </Container>
    </Box>
  );
}
