import axios from 'axios';
import { PokemonListResponse, Pokemon } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

export const PokemonService = {
    async getPokemonList(offset: number = 0, limit: number = 20): Promise<PokemonListResponse> {
        try {
            const response = await api.get(`/pokemon?offset=${offset}&limit=${limit}`);
            return response.data;
        } catch (error) {
            throw new Error('Erro ao carregar lista de Pokémon');
        }
    },

    async getPokemonDetails(url: string): Promise<Pokemon> {
        try {
            const response = await api.get(url);
            return response.data;
        } catch (error) {
            throw new Error('Erro ao carregar detalhes do Pokémon');
        }
    },

    async getPokemonByName(name: string): Promise<Pokemon> {
        try {
            const response = await api.get(`/pokemon/${name}`);
            return response.data;
        } catch (error) {
            throw new Error('Erro ao carregar Pokémon');
        }
    },
};