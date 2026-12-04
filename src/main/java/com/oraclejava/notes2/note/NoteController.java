package com.oraclejava.notes2.note;

import java.net.URI;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/notes")
public class NoteController {

	@Autowired
	private NoteService noteService;

	@GetMapping
	public List<Note> list() {
		return noteService.findAll();
	}

	@GetMapping("/{id}")
	public Note get(@PathVariable Long id) {
		return noteService.findById(id);
	}

	@PostMapping
	public ResponseEntity<Note> create(@RequestBody NoteRequest request) {
		Note created = noteService.create(request);
		return ResponseEntity.created(URI.create("/notes/" + created.getId())).body(created);
	}

	@PutMapping("/{id}")
	public Note update(@PathVariable Long id, @RequestBody NoteRequest request) {
		return noteService.update(id, request);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		noteService.delete(id);
		return ResponseEntity.noContent().build();
	}

}
