package com.oraclejava.notes2.note;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class NoteService {

	@Autowired
	private NoteRepository noteRepository;

	public List<Note> findAll() {
		return noteRepository.findAll(Sort.by("id"));
	}

	public Note findById(Long id) {
		return noteRepository.findById(id).orElseThrow(() -> new NoteNotFoundException(id));
	}

	@Transactional
	public Note create(NoteRequest request) {
		validate(request);
		return noteRepository.save(new Note(request.title(), request.content()));
	}

	@Transactional
	public Note update(Long id, NoteRequest request) {
		validate(request);
		Note note = findById(id);
		note.update(request.title(), request.content());
		return noteRepository.saveAndFlush(note);
	}

	@Transactional
	public void delete(Long id) {
		Note note = findById(id);
		noteRepository.delete(note);
	}

	private void validate(NoteRequest request) {
		if (request == null || request.title() == null || request.title().isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "title must not be blank");
		}
	}

}
